'use strict';

main();

function NormalisedToDevice( coord, axisSize ) {
    var halfAxisSize = axisSize / 2;
    var deviceCoord = ( coord + 1 ) * halfAxisSize;
    return deviceCoord;
}

function DeviceToNormalised( coord, axisSize ) {
    var halfAxisSize = axisSize / 2;
    var normalisedCoord = ( coord / halfAxisSize ) - 1;
    return normalisedCoord;
}

function main() {
    const canvas = document.querySelector( "#glcanvas" );

    const gl = canvas.getContext( "webgl" );

    if( !gl ) {
        alert( "Unable to setup WebGL. Your browser or computer may not support it." );
        return;
    }

    // Coordinates of the dots
    var vertices = [
         0.5, 0.5, 0.0,
        -0.5, -0.5, 0.0,
        0.5, -0.5, 0.0
    ];

    var indices = [ 0, 1, 2];

    // var vertices = [
    //     DeviceToNormalised( 320, canvas.width ), DeviceToNormalised( 240, canvas.height ), 0.0,
    //     0.5, -0.5, 0.0,
    //     1.0, 1.0, 0.0 
    // ];
    var vertex_buffer = gl.createBuffer( );

    gl.bindBuffer( gl.ARRAY_BUFFER, vertex_buffer );

    gl.bufferData( gl.ARRAY_BUFFER, new Float32Array( vertices ), gl.STATIC_DRAW );

    gl.bindBuffer( gl.ARRAY_BUFFER, null ); // unbinding

    var Index_Buffer = gl.createBuffer( );

    gl.bindBuffer( gl.ELEMENT_ARRAY_BUFFER, Index_Buffer );

    gl.bufferData( gl.ELEMENT_ARRAY_BUFFER, new Uint16Array( indices ), gl.STATIC_DRAW );

    gl.bindBuffer( gl.ELEMENT_ARRAY_BUFFER, null ); //unbinding

    // Vertex Shader PART
    var vertCode = 'attribute vec3 coordinates;' + 
                    'void main(void)' +
                    '{' +
                        'gl_Position = vec4(coordinates, 1.0);' +
                        '/* gl_PointSize = 10.0; */' +
                    '}';

    var vertShader = gl.createShader( gl.VERTEX_SHADER );
    
    gl.shaderSource( vertShader, vertCode );

    gl.compileShader( vertShader );


    // Fragment Shader PART
    var fragCode = 'void main(void)' +
                   '{' +
                        'gl_FragColor = vec4(0.0, 0.0, 0.0, 0.1);' +
                    '}';

    var fragShader = gl.createShader( gl.FRAGMENT_SHADER );

    gl.shaderSource( fragShader, fragCode );

    gl.compileShader( fragShader );


    // Render Program
    var shaderProgram = gl.createProgram( );

    gl.attachShader( shaderProgram, vertShader );

    gl.attachShader( shaderProgram, fragShader );

    gl.linkProgram( shaderProgram );

    gl.useProgram( shaderProgram );

    gl.bindBuffer( gl.ARRAY_BUFFER, vertex_buffer );

    gl.bindBuffer( gl.ELEMENT_ARRAY_BUFFER, Index_Buffer );

    var coord = gl.getAttribLocation( shaderProgram, "coordinates" );

    gl.vertexAttribPointer( coord, 3, gl.FLOAT, false, 0, 0);

    gl.enableVertexAttribArray( coord );

    // provides the background color
    gl.clearColor( 0.23, 0.4, 0.5, 1.0);

    gl.enable( gl.DEPTH_TEST );

    gl.clear( gl.COLOR_BUFFER_BIT );

    gl.viewport( 0, 0, canvas.width, canvas.height );

    //gl.drawArrays( gl.POINTS, 0, 3 );
    gl.drawElements( gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    
}